import Count from "@/componets/Count";
import Header from "@/componets/Header";


export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="w-full max-w-3xl  py-32 px-16 bg-white dark:bg-black sm:items-start">
       
        <Header/>
        <Count/>

      </main>
    </div>
  );
}
