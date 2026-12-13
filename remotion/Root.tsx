import { Composition } from "remotion";
import { IceUpWeb } from "./IceUpWeb";
import { DURATION, FPS, HEIGHT, WIDTH } from "./theme";

export function RemotionRoot() {
  return (
    <Composition
      id="IceUpWeb"
      component={IceUpWeb}
      durationInFrames={DURATION}
      fps={FPS}
      width={WIDTH}
      height={HEIGHT}
    />
  );
}
