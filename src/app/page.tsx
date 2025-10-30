import { Button } from "@/components/ui/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty";
import { ArrowUpRightIcon, Link, MessageSquareIcon } from "lucide-react";

export default function Home() {
  return (
    <div className="container mx-auto max-w-3xl px-4 py-8 space-y-8">
      <Empty className="border border-dashed">
        <EmptyHeader>
          <EmptyMedia variant="icon">
            <MessageSquareIcon />
          </EmptyMedia>
          <EmptyTitle>No Chat Rooms</EmptyTitle>
          <EmptyDescription>
            create a new chat room to get started.
          </EmptyDescription>
        </EmptyHeader>
        <EmptyContent>
          <Button variant="link" asChild size="sm">
            <a href="rooms/new">
              Create Room <ArrowUpRightIcon />
            </a>
          </Button>
        </EmptyContent>
      </Empty>
    </div>
  );
}
