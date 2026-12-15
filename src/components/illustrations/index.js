import {
  LaptopIllo, CameraIllo, ServerIllo, NetworkIllo, AccessoriesIllo,
  BuildingIllo, HealthIllo, BooksIllo, BagIllo, GearIllo, ChartIllo, LayersIllo,
} from "./Illustrations";

export { LaptopIllo, CameraIllo, ServerIllo, NetworkIllo, AccessoriesIllo, BuildingIllo, HealthIllo, BooksIllo, BagIllo, GearIllo, ChartIllo, LayersIllo };

/** Illustration lookup by product-category / industry slug. */
export const illoFor = {
  computing: LaptopIllo,
  surveillance: CameraIllo,
  "servers-storage": ServerIllo,
  networking: NetworkIllo,
  accessories: AccessoriesIllo,
  corporate: BuildingIllo,
  healthcare: HealthIllo,
  education: BooksIllo,
  retail: BagIllo,
  manufacturing: GearIllo,
  smb: ChartIllo,
};
