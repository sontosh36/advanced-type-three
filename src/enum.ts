// product order for a t-shirt
enum Color {
    Red = "red",
    Blue = "blue",
    Orange = "orange",
}
type TeeShirt = {
    size: number;
    color: Color;
}

const teeShirtOrder1: TeeShirt = {
    size: 43,
    color: Color.Blue,
}
const teeShirtOrder2: TeeShirt = {
    size: 43,
    color: Color.Red,
}
const teeShirtOrder3: TeeShirt = {
    size: 43,
    color: Color.Orange,
}

// blog post status
enum Status {
    Draft,
    Published,
    Completed
}
type Article = {
    id: number;
    title: string;
    status: Status
}

const article1: Article = {
    id: 1,
    title: "Article 1",
    status: Status.Draft
}
const article2: Article = {
    id: 2,
    title: "Article 2", 
    status: Status.Published,
}

console.log(article1);