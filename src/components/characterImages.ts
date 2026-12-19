import charDioImg from '../assets/images/char_dio_1796852464636.jpg';
import charGojoImg from '../assets/images/char_gojo_1796852466197.jpg';
import charSukunaImg from '../assets/images/char_sukuna_1796852465990.jpg';
import charSaitamaImg from '../assets/images/char_saitama_1796852465948.jpg';
import charNarutoImg from '../assets/images/char_naruto_1796852466298.jpg';
import type { CharacterId } from '../game/types';

export const CHARACTER_IMAGES: Partial<Record<CharacterId, string>> = {
  dio: charDioImg,
  gojo: charGojoImg,
  sukuna: charSukunaImg,
  saitama: charSaitamaImg,
  naruto: charNarutoImg,
};
