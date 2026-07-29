import { useState } from "react";
import { useUser } from "../context/UserContext";
import { Camera, Pencil, X } from "lucide-react";

function Profile() {
  const { user, setUser } = useUser();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone
  });

  const handleRemovePhoto = () => {
  setUser({ ...user, profilePhoto: null });
};
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const photoUrl = URL.createObjectURL(file);
      setUser({ ...user, profilePhoto: photoUrl });
    }
  };

  const handleSave = () => {
    setUser({
      ...user,
      name: formData.name,
      email: formData.email,
      phone: formData.phone
    });
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user.name,
      email: user.email,
      phone: user.phone
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-xl">
      <h1 className="text-white text-2xl font-medium mb-8">My Profile</h1>

      <div className="bg-white/[0.03] border border-white/10 rounded-xl p-6">

    {/* Profile photo */}
<div className="flex flex-col items-center mb-6">
  <div className="relative">
    <div className="w-28 h-28 rounded-full bg-[#7F77DD]/20 flex items-center justify-center overflow-hidden border-2 border-white/10">
      {user.profilePhoto ? (
        <img src={user.profilePhoto} alt="Profile" className="w-full h-full object-cover" />
      ) : (
        <span className="text-white text-3xl font-medium">
          {user.name.charAt(0)}
        </span>
      )}
    </div>

    <label className="absolute bottom-0 right-0 bg-[#7F77DD] p-2 rounded-full cursor-pointer border-2 border-[#1A1525]">
      <Camera size={14} color="white" />
      <input 
        type="file" 
        accept="image/*" 
        className="hidden" 
        onChange={handlePhotoChange}
      />
    </label>
  </div>

  {user.profilePhoto && (
    <button
      onClick={handleRemovePhoto}
      className="text-red-400 text-xs mt-3 hover:text-red-300"
    >
      Remove photo
    </button>
  )}
</div>
        {/* Name field */}
        <div className="mb-4">
          <label className="text-gray-400 text-sm block mb-1">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={!isEditing}
            className={`w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2 ${
              !isEditing && "opacity-60 cursor-not-allowed"
            }`}
          />
        </div>

        {/* Email field */}
        <div className="mb-4">
          <label className="text-gray-400 text-sm block mb-1">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={!isEditing}
            className={`w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2 ${
              !isEditing && "opacity-60 cursor-not-allowed"
            }`}
          />
        </div>

        {/* Phone field */}
        <div className="mb-6">
          <label className="text-gray-400 text-sm block mb-1">Phone (optional)</label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            disabled={!isEditing}
            placeholder="Not added yet"
            className={`w-full bg-[#0F0B1A] text-white border border-white/10 rounded-lg px-4 py-2 ${
              !isEditing && "opacity-60 cursor-not-allowed"
            }`}
          />
        </div>

        {/* Action buttons */}
        {!isEditing ? (
          <button
            onClick={() => setIsEditing(true)}
            className="flex items-center gap-2 bg-[#7F77DD] text-white px-5 py-2 rounded-lg text-sm"
          >
            <Pencil size={14} />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-3">
            <button
              onClick={handleSave}
              className="bg-[#7F77DD] text-white px-5 py-2 rounded-lg text-sm"
            >
              Save Changes
            </button>
            <button
              onClick={handleCancel}
              className="border border-white/20 text-gray-300 px-5 py-2 rounded-lg text-sm"
            >
              Cancel
            </button>
          </div>
        )}

      </div>
    </div>
  );
}

export default Profile;