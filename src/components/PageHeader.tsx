import { Search } from "lucide-react";
import { Input } from "./ui/input";

const PageHeader = () => {
  return (
    <div className="flex items-center justify-center flex-col ">
      <div className="-space-y-12">
        <img
          className="w-sm"
          src="src\assets\hero-img.png"
          alt="Welcome to MovieHub"
        />
        <p className="text-white font-semibold text-2xl text-center mt">
          Os <span className="text-primary">filmes</span> que você ama <br />
          em um só lugar!
        </p>
      </div>
      <div className="relative mt-5 w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-chart-5" />
        <Input
          type="text"
          className="pl-10 text-chart-5 w-full border-none bg-sidebar-foreground"
          placeholder="Busque por mais de 300 filmes"
        />
      </div>
    </div>
  );
};

export default PageHeader;
