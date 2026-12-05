import { NextResponse } from "next/server";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { db, isFirebaseConfigured } from "@/lib/firebase";

const VALID_PACKAGES = new Set([
  "Starter Vibe",
  "Growth Engine",
  "Global Enterprise",
  "Web Development",
  "Social Media Marketing",
  "Brand Identity & Design",
  "Commercial Video Production",
  "3D Animation & Visuals",
  "Education & Institute Branding",
  "Custom Inquiry",
]);

export async function POST(request) {
  try {
    const body = await request.json().catch(() => null);

    if (!body || typeof body !== "object") {
      return NextResponse.json(
        { error: "Invalid request payload." },
        { status: 400 }
      );
    }

    const name = typeof body.name === "string" ? body.name.trim() : "";
    const contactInfo =
      typeof body.contactInfo === "string" ? body.contactInfo.trim() : "";
    const servicePackage =
      typeof body.servicePackage === "string"
        ? body.servicePackage.trim()
        : "Custom Inquiry";
    const details = typeof body.details === "string" ? body.details.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (contactInfo.length < 5) {
      return NextResponse.json(
        { error: "Please enter a valid email address or WhatsApp number." },
        { status: 400 }
      );
    }

    if (details.length < 10) {
      return NextResponse.json(
        {
          error:
            "Please share a few details about your project (at least 10 characters).",
        },
        { status: 400 }
      );
    }

    const normalizedPackage = VALID_PACKAGES.has(servicePackage)
      ? servicePackage
      : "Custom Inquiry";

    const leadPayload = {
      name,
      contactInfo,
      servicePackage: normalizedPackage,
      details,
      source: "vibeads-official-website",
      submittedAt: new Date().toISOString(),
    };

    if (isFirebaseConfigured() && db) {
      const docRef = await addDoc(collection(db, "leads"), {
        ...leadPayload,
        createdAt: serverTimestamp(),
      });

      return NextResponse.json(
        {
          success: true,
          mode: "firestore",
          id: docRef.id,
          message:
            "Your inquiry has been saved! Our team will reach out within 2 hours.",
        },
        { status: 201 }
      );
    }

    // Clean local fallback when Firebase environment keys aren't configured yet
    const mockId = `mock_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
    console.info("[VibeAds Studio Contact Mock Lead]", {
      id: mockId,
      ...leadPayload,
    });

    return NextResponse.json(
      {
        success: true,
        mode: "mock",
        id: mockId,
        message:
          "Thanks for reaching out! Your brief was received (local preview mode — add Firebase keys in .env.local for live DB storage).",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error processing /api/contact submission:", error);
    return NextResponse.json(
      {
        error:
          "Something went wrong while submitting your request. Please try WhatsApp (+94 78 3151 136) or try again shortly.",
      },
      { status: 500 }
    );
  }
}
