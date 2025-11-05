import { SaxAddOutline } from "@meysam213/iconsax-react";
import { Button } from "@/components/ui/button";

interface AddPageButtonProps {
  onClick: () => void;
}

export function AddPageButton({ onClick }: AddPageButtonProps) {
  return (
    <div className="flex justify-center w-full mt-2">
      <Button onClick={onClick} variant="default" className="group">
        <SaxAddOutline width={64} height={64} className="text-white text-3xl" />

        <span>Add new page</span>
      </Button>
    </div>
  );
}
