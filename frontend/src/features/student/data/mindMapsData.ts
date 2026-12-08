export interface MindMap {
  id: number;
  title: string;
  subject: "Mathematics" | "Science";
  className: "Class 9" | "Class 10";
  updated: string;
  updatedOrder: number;
  color: string;
  lightColor: string;
  bookmarked: boolean;
}

export const mindMapsData: MindMap[] = [
  {
    id: 1,
    title: "Real Numbers",
    subject: "Mathematics",
    className: "Class 10",
    updated: "Updated 2 days ago",
    updatedOrder: 2,
    color: "#9333EA",
    lightColor: "#F3E8FF",
    bookmarked: true,
  },
  {
    id: 2,
    title: "Chemical Reactions",
    subject: "Science",
    className: "Class 10",
    updated: "Updated 3 days ago",
    updatedOrder: 3,
    color: "#06B6A4",
    lightColor: "#CCFBF1",
    bookmarked: false,
  },
  {
    id: 3,
    title: "Life Processes",
    subject: "Science",
    className: "Class 10",
    updated: "Updated 4 days ago",
    updatedOrder: 4,
    color: "#F59E0B",
    lightColor: "#FEF3C7",
    bookmarked: false,
  },
  {
    id: 4,
    title: "Quadratic Equations",
    subject: "Mathematics",
    className: "Class 10",
    updated: "Updated 5 days ago",
    updatedOrder: 5,
    color: "#0284C7",
    lightColor: "#E0F2FE",
    bookmarked: true,
  },
  {
    id: 5,
    title: "Motion",
    subject: "Science",
    className: "Class 9",
    updated: "Updated 6 days ago",
    updatedOrder: 6,
    color: "#EC4899",
    lightColor: "#FCE7F3",
    bookmarked: false,
  },
  {
    id: 6,
    title: "Polynomials",
    subject: "Mathematics",
    className: "Class 9",
    updated: "Updated 1 week ago",
    updatedOrder: 7,
    color: "#8B5CF6",
    lightColor: "#EDE9FE",
    bookmarked: false,
  },
];

