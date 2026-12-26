import LottieModule from "lottie-react";

const Lottie = LottieModule.default;

export function AnimationLottie({ fileAnimation, width = 200, height = 200 }) {
  return (
    <Lottie
      animationData={fileAnimation?.default || fileAnimation}
      loop
      style={{ width, height }}
    />
  );
}