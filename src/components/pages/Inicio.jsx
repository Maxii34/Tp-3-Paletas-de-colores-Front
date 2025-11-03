import { CardColors } from "../CardColors";
import { ImputColors } from "../ImputColors";

export const Inicio = () => {
  return (
    <div className="container mx-auto px-4">
      <ImputColors />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mt-5 justify-items-center max-w-5xl mx-auto">
        <CardColors />
        <CardColors />
        <CardColors />
        <CardColors />
        <CardColors />
      </div>
    </div>
  );
};
