// To add a certificate: put the image in public/images/certificates/ and add an entry here.
export type Certificate = { title: string; issuer: string; date: string; image?: string; file?: string; description?: string };
export const certificates: Certificate[] = [
  // { title: "Certificate name", issuer: "Organization", date: "Month Year", image: "/images/certificates/name.jpg", description: "Short note" },
];
