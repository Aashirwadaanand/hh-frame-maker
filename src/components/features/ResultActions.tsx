import React from "react";
import { Download, X, RefreshCw } from "lucide-react";
import { Button } from "../ui/Button";
import type { BuilderData } from "../../types/builder";
import { getTwitterShareUrl } from "../../lib/share";

interface ResultActionsProps {
  data: BuilderData;
  onRestart: () => void;
  onDownload: () => void;
}

export const ResultActions: React.FC<ResultActionsProps> = ({
  data,
  onRestart,
  onDownload,
}) => {
  const twitterUrl = getTwitterShareUrl(data);

  return (
    <div className="flex flex-col gap-3 w-full max-w-sm mx-auto px-4 mt-2">
      <div className="flex gap-3">
        {/* Download Trigger */}
        <Button
          variant="accent"
          onClick={onDownload}
          className="flex-1 flex items-center justify-center gap-2"
        >
          <Download className="w-4 h-4" />
          DOWNLOAD
        </Button>

        {/* Share Intent */}
        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex"
        >
          <Button
            variant="primary"
            className="w-full flex items-center justify-center gap-2"
          >
            <X className="w-4 h-4" />
            SHARE TO X
          </Button>
        </a>
      </div>

      {/* Restart */}
      <Button
        variant="hacker"
        onClick={onRestart}
        className="w-full flex items-center justify-center gap-2"
      >
        <RefreshCw className="w-4 h-4" />
        CREATE NEW CARD
      </Button>
    </div>
  );
};
