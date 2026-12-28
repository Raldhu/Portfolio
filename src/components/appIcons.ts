import type { IconType } from "react-icons";
import {
  TbDeviceMobile,
  TbMovie,
  TbPlayerRecordFilled,
  TbRadio,
  TbVinyl,
  TbWaveSine,
} from "react-icons/tb";
import type { AppId, ScreenId } from "@/types";

/** Shared by the hero phone and the experience cards. */
export const APP_ICONS: Record<ScreenId | AppId, IconType> = {
  home: TbDeviceMobile,
  dramaflicks: TbMovie,
  radio: TbRadio,
  unmix: TbWaveSine,
  "unmix-offline": TbVinyl,
  recorder: TbPlayerRecordFilled,
};
