import { Role } from 'src/generated/prisma/enums';

export type CurrentUser = {
  id: string;
  role: Role;
};
