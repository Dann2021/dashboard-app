
import clsx from "clsx";
import Bouton from "./ui/Bouton";


export default function Btn({ 
  icon: Icon,
  title,
  onClick,
  active=false,
  children,
  ...props
}) {
  return (
    <Bouton
    
      onClick={onClick}
      title={title}
      taille="min"
      variant="contour"
      className={clsx(
        "bouton-icone ronde toolbar-btn",
        active && "toolbar-btn--active"
      )}
      {...props}
    >
      {Icon && <Icon size={15} strokeWidth={1.8} />}
      {children}
    </Bouton>
  );
}