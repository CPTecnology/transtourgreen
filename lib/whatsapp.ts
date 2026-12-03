
export const WHATSAPP_NUMBER = "2385864379";

export interface BookingData {
  name: string;
  phone: string;
  experience: string;
  date: string;
  people: string;
  pickup: string;
  notes: string;
  language?: "PT" | "EN";
}

export function formatBookingDate(
  date: string,
  locale = "pt-PT"
): string {
  if (!date) return locale === "pt-PT" ? "A combinar" : "To be confirmed";

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

export function createBookingMessage(data: BookingData): string {
  const isEnglish = data.language === "EN";

  if (isEnglish) {
    return [
      "🌿 *NEW BOOKING REQUEST*",
      "*TRANS TOUR GREEN MONTE*",
      "",
      "Hello José! I would like to request a booking through the website.",
      "",
      "👤 *CUSTOMER DETAILS*",
      `Name: ${data.name}`,
      `Phone: ${data.phone}`,
      "",
      "🚙 *BOOKING DETAILS*",
      `Experience: ${data.experience}`,
      `Preferred date: ${formatBookingDate(data.date, "en-GB")}`,
      `Number of people: ${data.people}`,
      `Pickup location: ${data.pickup}`,
      "",
      "📝 *NOTES*",
      data.notes || "No additional notes.",
      "",
      "📌 *STATUS: AWAITING CONFIRMATION*",
      "",
      "I look forward to confirmation of availability and pricing.",
      "",
      "Thank you!",
    ].join("\n");
  }

  return [
    "🌿 *NOVO PEDIDO DE RESERVA*",
    "*TRANS TOUR GREEN MONTE*",
    "",
    "Olá José! Gostaria de solicitar uma reserva através do website.",
    "",
    "👤 *DADOS DO CLIENTE*",
    `Nome: ${data.name}`,
    `Telefone: ${data.phone}`,
    "",
    "🚙 *DETALHES DA RESERVA*",
    `Experiência: ${data.experience}`,
    `Data pretendida: ${formatBookingDate(data.date, "pt-PT")}`,
    `Número de pessoas: ${data.people}`,
    `Local de recolha: ${data.pickup}`,
    "",
    "📝 *OBSERVAÇÕES*",
    data.notes || "Sem observações adicionais.",
    "",
    "📌 *ESTADO: AGUARDANDO CONFIRMAÇÃO*",
    "",
    "Aguardo a confirmação da disponibilidade e informações sobre o preço.",
    "",
    "Obrigado!"
  ].join("\n");
}

export function getWhatsAppBookingUrl(data: BookingData): string {
  const message = createBookingMessage(data);

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
