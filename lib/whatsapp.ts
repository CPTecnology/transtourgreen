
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

const clean = (value?: string): string =>
  value?.trim() ?? "";

export function getLocalDateInputValue(date: Date): string {
  return [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, "0"),
    String(date.getDate()).padStart(2, "0"),
  ].join("-");
}

export function formatBookingDate(
  date: string,
  locale = "pt-PT"
): string {
  if (!date) {
    return locale === "pt-PT"
      ? "A combinar"
      : "To be confirmed";
  }

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) {
    return locale === "pt-PT"
      ? "A combinar"
      : "To be confirmed";
  }

  return new Intl.DateTimeFormat(locale, {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(parsedDate);
}

function getPeopleLabel(
  people: string,
  isEnglish: boolean
): string {
  const quantity = Number(people);

  if (!Number.isFinite(quantity) || quantity < 1) {
    return people || (isEnglish ? "Not specified" : "Não indicado");
  }

  const label = isEnglish
    ? quantity === 1 ? "person" : "people"
    : quantity === 1 ? "pessoa" : "pessoas";

  return `${quantity} ${label}`;
}

export function createBookingMessage(
  data: BookingData
): string {
  const isEnglish = data.language === "EN";

  const name = clean(data.name);
  const phone = clean(data.phone);
  const experience = clean(data.experience);
  const pickup = clean(data.pickup);
  const notes = clean(data.notes);

  const date = formatBookingDate(
    data.date,
    isEnglish ? "en-GB" : "pt-PT"
  );

  const people = getPeopleLabel(data.people, isEnglish);

  if (isEnglish) {
    return [
      " *NEW BOOKING REQUEST*",
      "*TRANS TOUR GREEN MONTE*",
      "",
      "Hello José! I would like to request a booking through your website.",
      "",
      " *CUSTOMER INFORMATION*",
      `Name: ${name || "Not provided"}`,
      `Phone: ${phone || "Not provided"}`,
      "",
      " *BOOKING DETAILS*",
      `Experience(s): ${experience || "To be selected"}`,
      `Preferred date: ${date}`,
      `Participants: ${people}`,
      ...(pickup ? [`Pickup location: ${pickup}`] : []),
      ...(notes ? ["", " *ADDITIONAL NOTES*", notes] : []),
      "",
      " *BOOKING STATUS: PENDING CONFIRMATION*",
      "",
      "Please confirm availability and provide the total price.",
      "",
      "Thank you!",
    ].join("\n");
  }

  return [
    " *NOVO PEDIDO DE RESERVA*",
    "*TRANS TOUR GREEN MONTE*",
    "",
    "Olá José! Gostaria de solicitar uma reserva através do vosso website.",
    "",
    " *DADOS DO CLIENTE*",
    `Nome: ${name || "Não indicado"}`,
    `Telefone: ${phone || "Não indicado"}`,
    "",
    " *DETALHES DA RESERVA*",
    `Experiência(s): ${experience || "Por selecionar"}`,
    `Data pretendida: ${date}`,
    `Participantes: ${people}`,
    ...(pickup ? [`Local de recolha: ${pickup}`] : []),
    ...(notes ? ["", " *OBSERVAÇÕES*", notes] : []),
    "",
    " *ESTADO: AGUARDANDO CONFIRMAÇÃO*",
    "",
    "Por favor, confirme a disponibilidade e informe o preço total da experiência.",
    "",
    "Obrigado!",
  ].join("\n");
}

export function getWhatsAppBookingUrl(
  data: BookingData
): string {
  const message = createBookingMessage(data);

  const phoneNumber = WHATSAPP_NUMBER.replace(/\D/g, "");

  return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
}
