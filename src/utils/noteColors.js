export const noteColors = [
  {
    id: "purple",
    name: "Purple",
    background: "bg-purple-100",
    border: "border-purple-200",
    dot: "bg-purple-500",
  },
  {
    id: "blue",
    name: "Blue",
    background: "bg-blue-100",
    border: "border-blue-200",
    dot: "bg-blue-500",
  },
  {
    id: "green",
    name: "Green",
    background: "bg-green-100",
    border: "border-green-200",
    dot: "bg-green-500",
  },
  {
    id: "yellow",
    name: "Yellow",
    background: "bg-yellow-100",
    border: "border-yellow-200",
    dot: "bg-yellow-500",
  },
  {
    id: "pink",
    name: "Pink",
    background: "bg-pink-100",
    border: "border-pink-200",
    dot: "bg-pink-500",
  },
  {
    id: "orange",
    name: "Orange",
    background: "bg-orange-100",
    border: "border-orange-200",
    dot: "bg-orange-500",
  },
];

export function getNoteColor(id) {
  return noteColors.find((color) => color.id === id)
    ?? noteColors[0];
}