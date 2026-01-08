import Header from '@/components/header/header';
import Services from "@/components/services/services";
import Main from '@/components/main/main';

export default function Home() {
  return (
    <div>
      <Header></Header>
      <Main />
      <Services></Services>
    </div>
  );
}
