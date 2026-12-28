import "./style.css";
export const metadata = {
  title: "Ali Mohamed Mahmoud | Java Backend Engineer",
  description:
    "Explore Ali Mohamed Mahmoud’s Java and Spring Boot projects, Android work, engineering experience and CV.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
