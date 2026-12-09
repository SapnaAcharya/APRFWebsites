import ComingSoonPage from "@/components/ui/ComingSoonPage";

export const metadata = {
  title: "Blogs | APRF",
  description: "Read blog articles from Apex Policy Research Foundation.",
};

export default function BlogsPage() {
  return (
    <ComingSoonPage
      category="Blogs"
      description="Read updates and commentary on policy research and development."
    />
  );
}
