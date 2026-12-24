import { fallbackPortfolio, type PortfolioData } from "../data/portfolio";

const apiUrl = import.meta.env.VITE_API_URL ?? "";

export type ContactInput = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

export async function getPortfolio(): Promise<PortfolioData> {
  try {
    const response = await fetch(`${apiUrl}/api/v1/portfolio`);
    if (!response.ok) {
      return fallbackPortfolio;
    }

    const data = (await response.json()) as Partial<PortfolioData>;
    return {
      ...fallbackPortfolio,
      ...data,
      skills: data.skills ?? fallbackPortfolio.skills,
      projects: data.projects ?? fallbackPortfolio.projects,
      experience: data.experience ?? fallbackPortfolio.experience
    };
  } catch {
    return fallbackPortfolio;
  }
}

export async function submitContact(input: ContactInput): Promise<void> {
  const response = await fetch(`${apiUrl}/api/v1/contact`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(input)
  });

  if (!response.ok) {
    throw new Error("No se pudo enviar el mensaje.");
  }
}
