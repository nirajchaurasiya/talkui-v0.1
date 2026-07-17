import { TalkProvider } from "@/context/TalkProvider";
import { TalkUIApp } from "@/components/demo/TalkUIApp";
import { ExperimentProvider } from "@/context/ExperimentProvider";
export default function Home() {
  return (
    <TalkProvider>
      <ExperimentProvider>
        <TalkUIApp />
      </ExperimentProvider>
    </TalkProvider>
  );
}
