type Navigator = (index: number) => void;

let navigator: Navigator | null = null;

export function setStageNavigator(fn: Navigator | null) {
  navigator = fn;
}

export function goToSection(index: number) {
  if (navigator) navigator(index);
}
