import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const customerApi = {
  async getWebFAQs(): Promise<{
    success: boolean;
    data?: Array<{
      _id?: string;
      id?: string;
      question: string;
      answer: string;
      category?: string;
      isActive?: boolean;
    }>;
    message?: string;
  }> {
    try {
      const snapshot = await getDocs(collection(db, "faqs"));
      const data = snapshot.docs.map((doc) => {
        const d = doc.data();
        return {
          _id: doc.id,
          id: doc.id,
          question: d.question ?? "",
          answer: d.answer ?? "",
          category: d.category ?? "general",
          isActive: d.isActive !== false,
        };
      });
      return { success: true, data };
    } catch (err) {
      console.error("Error fetching FAQs from Firestore:", err);
      return {
        success: false,
        message: err instanceof Error ? err.message : "Failed to load FAQs",
      };
    }
  },
};
