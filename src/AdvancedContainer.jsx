import { HelloWorldSample } from "./components/HelloWorldSample";
import "./ui/AdvancedContainer.css";

export function AdvancedContainer({ sampleText }) {
    return <HelloWorldSample sampleText={sampleText} />;
}
