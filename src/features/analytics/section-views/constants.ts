import { range } from "@shared/lib/utilities";


const VIEW_SHARE = 0.5;
const VIEW_THRESHOLD_STEPS = 20;
const VIEW_THRESHOLDS = range(VIEW_THRESHOLD_STEPS + 1).map((step) => {
    return step / VIEW_THRESHOLD_STEPS;
});

export { VIEW_SHARE, VIEW_THRESHOLDS };
