import { NextResponse } from "next/server";
import { getMongoClient } from "@/lib/mongodb";

export const runtime = "nodejs";

interface FeedbackPayload {
  id?: unknown;
  participant?: {
    role?: unknown;
  };
  submittedAt?: unknown;

  condition?: {
    personality?: unknown;
    dialogueMode?: unknown;
    typingEnabled?: unknown;
  };

  ratings?: {
    human?: unknown;
    understanding?: unknown;
    enjoyable?: unknown;
    distracting?: unknown;
    reuse?: unknown;
  };

  comments?: {
    favoriteMessage?: unknown;
    unnecessaryMessage?: unknown;
    usefulContext?: unknown;
    other?: unknown;
  };

  experiment?: {
    completedCount?: unknown;
    totalTasks?: unknown;

    tasks?: {
      projects?: unknown;
      profile?: unknown;
      notifications?: unknown;
      upload?: unknown;
      delete?: unknown;
      theme?: unknown;
      silent?: unknown;
    };

    preferredCondition?: unknown;
    delayedMessage?: unknown;
  };
}

function cleanText(value: unknown, maxLength = 2000) {
  if (typeof value !== "string") {
    return "";
  }

  return value.trim().slice(0, maxLength);
}

function cleanRating(value: unknown) {
  if (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 1 &&
    value <= 5
  ) {
    return value;
  }

  return null;
}

function cleanCount(value: unknown) {
  if (
    typeof value === "number" &&
    Number.isInteger(value) &&
    value >= 0 &&
    value <= 20
  ) {
    return value;
  }

  return 0;
}

export async function POST(request: Request) {
  try {
    const contentLength = Number(request.headers.get("content-length") ?? 0);

    if (contentLength > 25000) {
      return NextResponse.json(
        { error: "The feedback response is too large." },
        { status: 413 },
      );
    }

    const body = (await request.json()) as FeedbackPayload;

    const feedbackId = cleanText(body.id, 100);

    const ratings = {
      human: cleanRating(body.ratings?.human),
      understanding: cleanRating(body.ratings?.understanding),
      enjoyable: cleanRating(body.ratings?.enjoyable),
      distracting: cleanRating(body.ratings?.distracting),
      reuse: cleanRating(body.ratings?.reuse),
    };

    if (
      !feedbackId ||
      Object.values(ratings).some((rating) => rating === null)
    ) {
      return NextResponse.json(
        { error: "The feedback response is incomplete or invalid." },
        { status: 400 },
      );
    }

    const personality = cleanText(body.condition?.personality, 30);

    const dialogueMode = cleanText(body.condition?.dialogueMode, 30);

    if (!personality || !dialogueMode) {
      return NextResponse.json(
        { error: "The test condition is missing." },
        { status: 400 },
      );
    }

    const feedbackDocument = {
      feedbackId,

      submittedAt: cleanText(body.submittedAt, 50) || new Date().toISOString(),

      receivedAt: new Date(),

      prototypeVersion: "0.1",
      participant: {
        role: cleanText(body.participant?.role, 100),
      },
      condition: {
        personality,
        dialogueMode,
        typingEnabled: body.condition?.typingEnabled === true,
      },

      ratings,

      comments: {
        favoriteMessage: cleanText(body.comments?.favoriteMessage),

        unnecessaryMessage: cleanText(body.comments?.unnecessaryMessage),

        usefulContext: cleanText(body.comments?.usefulContext),

        other: cleanText(body.comments?.other),
      },

      experiment: {
        completedCount: cleanCount(body.experiment?.completedCount),

        totalTasks: cleanCount(body.experiment?.totalTasks),

        tasks: {
          projects: body.experiment?.tasks?.projects === true,

          profile: body.experiment?.tasks?.profile === true,

          notifications: body.experiment?.tasks?.notifications === true,

          upload: body.experiment?.tasks?.upload === true,

          delete: body.experiment?.tasks?.delete === true,

          theme: body.experiment?.tasks?.theme === true,

          silent: body.experiment?.tasks?.silent === true,
        },

        preferredCondition: cleanText(body.experiment?.preferredCondition, 30),

        delayedMessage: cleanText(body.experiment?.delayedMessage, 30),
      },
    };

    const client = await getMongoClient();

    const database = client.db(process.env.MONGODB_DB ?? "talkui");

    const collection = database.collection("feedback");

    const result = await collection.updateOne(
      {
        feedbackId,
      },
      {
        $setOnInsert: feedbackDocument,
      },
      {
        upsert: true,
      },
    );

    return NextResponse.json(
      {
        success: true,
        duplicate: result.upsertedCount === 0,
      },
      {
        status: result.upsertedCount === 0 ? 200 : 201,
      },
    );
  } catch (error) {
    console.error("Feedback submission failed:", error);

    return NextResponse.json(
      {
        error: "Feedback could not be submitted. Please try again.",
      },
      {
        status: 500,
      },
    );
  }
}
