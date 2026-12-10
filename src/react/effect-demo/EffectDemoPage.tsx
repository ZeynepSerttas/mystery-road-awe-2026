// THROWAWAY DEMO for Exercise 6, Demo 1-3. Not part of the real app.
// Open it with /react/#/effect-demo and open the browser console.
import CleanupDemo from "./CleanupDemo";
import DependencyDemo from "./DependencyDemo";
import RenderDemo from "./RenderDemo";

function EffectDemoPage() {
  return (
    <section className="view active">
      <h2>Effect demo (not part of the app)</h2>
      <RenderDemo />
      <DependencyDemo />
      <CleanupDemo />
    </section>
  );
}

export default EffectDemoPage;
