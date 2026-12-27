import NewsLetter from "../components/NewsLetter";

export function meta({ }) {
  return [
    { title: "Sreeja's Bridal Boutique" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <main>
      <div className="mb-10">Page</div>
      <NewsLetter />
    </main>
  );
}
