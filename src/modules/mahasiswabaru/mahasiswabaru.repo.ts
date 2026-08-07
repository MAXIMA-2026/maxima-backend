import MahasiswaBaruModel from "../../models/mahasiswabaru.model.js";

const isMahasiswaBaruNim = async (nim: string): Promise<boolean> => {
  const mahasiswaBaru = await MahasiswaBaruModel.findOne({
    attributes: ["nim"],
    where: { nim },
  });

  return mahasiswaBaru !== null;
};

export { isMahasiswaBaruNim };
