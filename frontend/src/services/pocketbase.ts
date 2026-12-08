import PocketBase from "pocketbase";

export interface GPost {
  id: string;
  date: string;
  slug: string;
  title: string;
  content: string;
  excerpt: string;
  image_url: string;
  author: string;
}

const POCKETBASE_URL = import.meta.env.VITE_POCKETBASE_URL || "http://127.0.0.1:8090";
const PB_COLLECTION = import.meta.env.VITE_POCKETBASE_COLLECTION || "posts";

// Initialize PocketBase client
export const pb = new PocketBase(POCKETBASE_URL);

// Mock data fallback
export const getMockPosts = (): GPost[] => {
  return [
    {
      id: "1",
      date: "2024-03-20",
      slug: "selamat-datang-di-blog-kami",
      title: "Selamat Datang di Blog Kami",
      content: "Ini adalah postingan pertama di blog kami yang menggunakan Pocketbase sebagai CMS. Anda bisa menambahkan postingan baru hanya dengan menambah data di database.",
      excerpt: "Postingan pertama kami menjelaskan cara kerja blog berbasis Pocketbase ini.",
      image_url: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?q=80&w=2070&auto=format&fit=crop",
      author: "Admin",
    },
    {
      id: "2",
      date: "2024-03-22",
      slug: "tips-menulis-konten-berkualitas",
      title: "Tips Menulis Konten Berkualitas",
      content: "Menulis konten yang menarik memerlukan latihan dan strategi.\n1. Kenali audiens Anda.\n2. Gunakan judul yang memikat.\n3. Berikan nilai tambah bagi pembaca.",
      excerpt: "Pelajari cara membuat konten yang menarik dan bermanfaat bagi pembaca blog Anda.",
      image_url: "https://images.unsplash.com/photo-1455390582262-044cdead277a?q=80&w=1973&auto=format&fit=crop",
      author: "Jules",
    },
  ];
};

export const pocketbaseService = {
  async getPosts(): Promise<GPost[]> {
    try {
      const result = await pb.collection(PB_COLLECTION).getList(1, 50, {
        expand: "image",
      });

      const records = result.items || [];
      console.log(`Pocketbase: ${records.length} records loaded.`);

      return records.map((record: any) => ({
        id: record.id,
        date: record.date || "",
        slug: record.slug || "",
        title: record.title || "",
        content: record.content || "",
        excerpt: record.excerpt || "",
        image_url: record.image?.file
          ? `${POCKETBASE_URL}/api/files/${PB_COLLECTION}/${record.id}/${record.image.file}`
          : "",
        author: record.author || "",
      }));
    } catch (e) {
      console.error("Pocketbase error:", e);
      return getMockPosts();
    }
  },

  async getPostBySlug(slug: string): Promise<GPost | null> {
    try {
      const record = await pb.collection(PB_COLLECTION).getFirstListItem(
        `slug="${slug}"`,
        { expand: "image" }
      );

      return {
        id: record.id,
        date: record.date || "",
        slug: record.slug || "",
        title: record.title || "",
        content: record.content || "",
        excerpt: record.excerpt || "",
        image_url: record.image?.file
          ? `${POCKETBASE_URL}/api/files/${PB_COLLECTION}/${record.id}/${record.image.file}`
          : "",
        author: record.author || "",
      };
    } catch (e) {
      console.error("Pocketbase getPostBySlug error:", e);
      return null;
    }
  },
};