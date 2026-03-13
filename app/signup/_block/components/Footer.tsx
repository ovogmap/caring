import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="w-full flex justify-end p-4 gap-2">
      <Button variant="outline">취소</Button>
      <Button variant="default" type="submit">
        완료
      </Button>
    </footer>
  );
}
