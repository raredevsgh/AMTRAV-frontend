import ClientServiceForm from "./ClientServiceForm";

type ClientServicePageProps = {
  searchParams: Promise<{ format?: string | string[] }>;
};

export default async function ClientServicePage({ searchParams }: ClientServicePageProps) {
  const params = await searchParams;
  const format = Array.isArray(params.format) ? params.format[0] : params.format;

  return <ClientServiceForm initialFormat={format} />;
}
