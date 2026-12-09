import axios from "axios";

export async function baixarPdf(
  url: string,
  nomeArquivo: string
): Promise<void> {
  const response = await axios.get(url, {
    responseType: "blob",
  });

  const contentType = response.headers["content-type"];
  const type = Array.isArray(contentType)
    ? (contentType[0] ?? "application/pdf")
    : String(contentType ?? "application/pdf");
  const blob = new Blob([response.data], { type });
  const downloadUrl = window.URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = nomeArquivo;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  window.URL.revokeObjectURL(downloadUrl);
}
