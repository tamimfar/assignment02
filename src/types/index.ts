export const USER_ROLE = {
    maintainer: "maintainer",
    contributor: "contributor"
} as const
export type userRole = typeof USER_ROLE[keyof typeof USER_ROLE];