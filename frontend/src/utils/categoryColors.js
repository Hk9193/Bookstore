const SPINE_COLORS = ["#1F3329", "#7A2E2E", "#B8934F", "#3E5C6B", "#5B4630"];

export function spineColorFor(category, categories) {
  const index = categories.indexOf(category);
  return SPINE_COLORS[index % SPINE_COLORS.length];
}

export default SPINE_COLORS;
