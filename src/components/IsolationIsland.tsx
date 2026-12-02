import { useState } from "react";
import { Alert, Badge, Button, Card, ThemeProvider } from "dil-ui";

import type { PresetId } from "../lib/showcase-data";

export default function IsolationIsland() {
  const [preset, setPreset] = useState<PresetId>("neobrutalism");
  const [clicks, setClicks] = useState(0);

  return (
    <ThemeProvider theme={preset} mode="light">
      <Card padding="lg" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <Badge variant="primary">React Island · client:visible</Badge>
          <Badge variant="success">Scoped dil-ui@1.0.0</Badge>
        </div>
        <h2 className="text-xl font-bold">
          Inside ThemeProvider ({preset})
        </h2>
        <p className="text-sm text-[var(--dil-color-muted-text)]">
          This island hydrates lazily when scrolled into view and applies its
          tokens exclusively to descendants of ThemeProvider.
        </p>
        <Alert variant="info">
          Host native HTML above keeps its own typography, borders, and spacing.
        </Alert>
        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={() => setClicks((value) => value + 1)}
          >
            Island clicks: {clicks}
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              setPreset((current) =>
                current === "neobrutalism" ? "retroterminal" : "neobrutalism",
              )
            }
          >
            Toggle island theme
          </Button>
        </div>
      </Card>
    </ThemeProvider>
  );
}
