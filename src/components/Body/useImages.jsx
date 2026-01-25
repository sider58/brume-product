import { useMemo } from 'react';
import mainImageRoot from '../../assets/images/eytys_titan-wool-black-pack-desktop-p.jpg';
import image2 from '../../assets/images/eytys_titan-wool-black-f-01.jpg';
import image3 from '../../assets/images/eytys_titan-wool-black-f-02.jpg';
import image4 from '../../assets/images/eytys_titan-wool-black-f-03.jpg';
import image5 from '../../assets/images/eytys_titan-wool-black-f-04.jpg';
import image6 from '../../assets/images/eytys_titan-wool-black-m-01.jpg';
import image7 from '../../assets/images/eytys_titan-wool-black-m-02.jpg';
import image8 from '../../assets/images/eytys_titan-wool-black-m-03.jpg';
import image9 from '../../assets/images/eytys_titan-wool-black-m-04.jpg';
import suggestion1 from '../../assets/images/1321064_MUST_1_85bd9a2b-f003-4dcf-b9c5-3eb2f767b6a2_720x.jpg';
import suggestion2 from '../../assets/images/FEM__LOOK_TS035_FRONT_4d73d590-6154-4143-a62b-21fe41365a73_1600x.jpg';
import suggestion3 from '../../assets/images/nike-air-span-ii-se-aq3120-003.jpg';
import suggestion4 from '../../assets/images/PLSRS_FA21_0124_370x.png';

// Hook custom pour centraliser les images utilisées dans le carousel et les suggestions.
// Utilise useMemo pour éviter de recalculer les tableaux d'images à chaque rendu.
function useImages() {
    // Images du carousel principal (packshots et variantes)
    const carouselImgRoot = useMemo(() => [
        {"carousel-img-1" : suggestion3},
        {"carousel-img-2" : suggestion3},
        {"carousel-img-3" : suggestion1},
        {"carousel-img-4" : image4},
        {"carousel-img-5" : image5},
        {"carousel-img-6" : image6},
        {"carousel-img-7" : image7},
        {"carousel-img-8" : image8},
    ], []);

    // Images pour la section suggestions
    const suggestionsImgRoot = useMemo(() => 
        [suggestion1, suggestion2, suggestion3, suggestion4],
    []);

    // Retourne un objet contenant toutes les racines d'images utiles
    return { mainImageRoot, carouselImgRoot, suggestionsImgRoot };
}

export default useImages;