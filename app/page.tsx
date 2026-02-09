// app/page.tsx or pages/index.tsx
import fs from "fs";
import path from "path";

export default function Home() {
  const postsDir = path.join(process.cwd(), "content/posts");
  const files = fs.readdirSync(postsDir);

  return (
    <ul>
      {files.map(f => (
        <li key={f}>{f}</li>
      ))}
    </ul>
  );
}
