export function toSafeUserProfile(user) {
  return {
    id: user._id.toString(),
    accountType: user.accountType,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phoneNumber: user.phoneNumber,
    ...(user.profileImage ? { profileImage: user.profileImage } : {}),
    createdAt: user.createdAt,
  };
}
