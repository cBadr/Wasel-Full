import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

export default async function PublicLayout({ children }) {
  const session = await auth();
  const settings = await prisma.setting.findMany();
  const settingsMap = settings.reduce((acc, curr) => {
    acc[curr.key] = curr.value;
    return acc;
  }, {});

  return (
    <>
      <Header settings={settingsMap} session={session} />
      <main className="flex-grow">{children}</main>
      <Footer settings={settingsMap} />
    </>
  );
}
