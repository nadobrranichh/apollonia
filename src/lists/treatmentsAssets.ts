import WhiteningImg from "../assets/whitening-img.webp";
import LesionsRemovalImg from "../assets/lesions-removal.webp";
import TeethCleaningImg from "../assets/teeth-cleaning.webp";
import SwarovskiCrystalsImg from "../assets/tooth-gems.png";
import GoldenToothGemsImg from "../assets/golden-tooth-gems.png";
import WhiteningTrayImg from "../assets/whitening-tray-cropped.png";
import SportsguardImg from "../assets/sportsguard.png";

export const treatmentsAssets = [
  { id: 1, imageSrc: WhiteningImg },
  { id: 2, imageSrc: TeethCleaningImg },
  { id: 3, imageSrc: LesionsRemovalImg },
];

export const accesoriesAssets = [
  { id: 1, imageSrc: [SwarovskiCrystalsImg, GoldenToothGemsImg] },
  { id: 2, imageSrc: WhiteningTrayImg },
  { id: 3, imageSrc: SportsguardImg },
];
