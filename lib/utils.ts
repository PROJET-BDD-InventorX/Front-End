import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import { signOut } from "./django/users";
import { Loan, LoanStatus, Product, Project, RequestStatus } from "./types";
import moment from "moment";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const generateProjectValue = (name: string) => {
  if (!name) return "";
  return name
    .toLowerCase() // tout en minuscules
    .trim() // enlever les espaces début/fin
    .replace(/\s+/g, "-") // remplacer les espaces par des tirets
    .replace(/[^a-z0-9-]/g, ""); // enlever tous les caractères spéciaux sauf les tirets
};

export const logOut = async () => {
  signOut()
    .then((res) => {
      // Need to refresh in order to quit dashboard
      window.location.reload();
    })
    .catch((err) => {
      alert(err);
    });
};

export const handleAddToClipboard = async (text: string) => {
  await navigator.clipboard.writeText(text);
};

export function jsonToCsv(rows: any[]) {
  if (!rows.length) return "";

  const headers = Object.keys(rows[0]);
  const lines = rows.map((row) =>
    headers.map((h) => JSON.stringify(row[h] ?? "")).join(",")
  );

  return [headers.join(","), ...lines].join("\n");
}

export function downloadCsv(
  data: Product[] | Project[] | Loan[],
  label: string = "data"
) {
  const csv = jsonToCsv(data);

  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;

  link.download = `export_${label}_${moment().format("DD-MM-YY_HH:mm")}.csv`;

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

export async function fetchJsonWithErrorDetail(
  url: string,
  options?: RequestInit
) {
  try {
    const res = await fetch(url, options);

    const contentType = res.headers.get("content-type") || "";
    let json: any = null;

    if (contentType.includes("application/json")) {
      json = await res.json();
    } else {
      // fallback texte (HTML, etc.) pour debug
      const text = await res.text();
      console.error("Non-JSON response", res.status, text);
    }

    return {
      ok: res.ok,
      status: res.status,
      data: res.ok ? json : null,
      errorDetail: !res.ok && json ? json.detail : null,
    };
  } catch (error) {
    console.error("Fetch error:", error);
    return {
      ok: false,
      status: 0,
      data: null,
      errorDetail: "Network error or server is unreachable",
    };
  }
}

export const loanLabelFormatter = (status: LoanStatus | RequestStatus) => {
  switch (status) {
    case "processed":
      return "Traité";
    case "pending":
      return "En attente";
    case "done":
      return "Terminé";
    case "active":
      return "En cours";
    case "denied":
      return "Refusé";
    case "to_collect":
      return "À récupérer";
    default:
      return status;
  }
};

export const getGitAvatarUrl = (first_name: string) => {
  let username = "";

  switch (first_name.toLowerCase()) {
    case "mathias":
      username = "mbartolas7";
      break;
    case "adrien":
      username = "adriponcelet";
      break;
    case "romain":
      username = "Baubow";
      break;
    case "alexandre":
      username = "ToussaintAlexandre620";
      break;
    default:
      return ``;
  }

  return `https://github.com/${username}.png`;
};
