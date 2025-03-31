import noPhoto from "./img/nophoto.jpg";
import largeDown from "./img/icons/large-down.svg";
import mediumDown from "./img/icons/medium-down.svg";
import smallDown from "./img/icons/small-down.svg";
import largeUp from "./img/icons/large-up.svg";
import mediumUp from "./img/icons/medium-up.svg";
import smallUp from "./img/icons/small-up.svg";
import search from "./img/icons/search.svg";
import back from "./img/icons/back.svg";
import calendar_icon from "./img/icons/calendar_icon.svg";
import map from "./img/icons/map.svg";

interface Icons {
  noPhoto: string;
  largeDown: string;
  mediumDown: string;
  smallDown: string;
  largeUp: string;
  mediumUp: string;
  smallUp: string;
  search: string;
  back: string;
  calendar_icon: string;
  map: string;
}

const icons: Icons = {
  noPhoto,
  largeDown,
  mediumDown,
  smallDown,
  largeUp,
  mediumUp,
  smallUp,
  search,
  back,
  calendar_icon,
  map,
};

export default icons;
