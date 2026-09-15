import { ReviewContentPanel } from "./ReviewContentPanel";
import { TeacherMessagesPanel } from "./TeacherMessagesPanel";

export function ReviewInterfaceView() {
  return (
    <div className="grid grid-cols-1 gap-6 pb-10 xl:grid-cols-[minmax(0,1.7fr)_minmax(280px,0.9fr)]">
      <ReviewContentPanel />
      <TeacherMessagesPanel />
    </div>
  );
}
