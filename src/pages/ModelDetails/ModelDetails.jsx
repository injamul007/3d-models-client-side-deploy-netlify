import { useContext } from "react";
import { useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router";
import Swal from "sweetalert2";
import { AuthContext } from "../../context/AuthContext";
import { useState } from "react";

const ModelDetails = () => {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [model, setModel] = useState({});
  const [loading, setLoading] = useState(true);
  const { id } = useParams();
  const [refetch, setRefetch] = useState(false);

  useEffect(() => {
    setTimeout(() => {
      fetch(`https://3d-models-server-theta.vercel.app/models/${id}`, {
        headers: {
          authorization: `Bearer ${user.accessToken}`,
        },
      })
        .then((res) => res.json())
        .then((data) => {
          setModel(data);
          setLoading(false);
        })
        .catch((error) => console.log(error));
    }, 1000);
  }, [id, user, refetch]);

  if (loading)
    return (
      <div className="flex items-center h-[50vh] justify-center mx-auto">
        <span className="loading loading-infinity loading-xl"></span>
      </div>
    );

  const {
    thumbnailUrl,
    category,
    downloads,
    created_by,
    description,
    name,
    _id,
  } = model || {};

  const handleDownload = () => {
    const finalModelWithoutId = {
      name: model.name,
      category: model.category,
      description: model.description,
      thumbnailUrl: model.thumbnailUrl,
      created_by: model.created_by,
      created_at: model.created_at,
      downloads: model.downloads,
    };

    fetch(
      `https://3d-models-server-theta.vercel.app/my-downloads/${model._id}`,
      {
        method: "POST",
        headers: {
          "content-type": "application/json",
        },
        body: JSON.stringify({
          ...finalModelWithoutId,
          downloaded_by: user.email,
        }),
      }
    )
      .then((res) => res.json())
      .then((data) => {
        console.log("after new download post", data);
        Swal.fire({
          position: "top-end",
          icon: "success",
          title: "Download Successfully",
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: "small-swal-popup",
          },
        });
        setRefetch(!refetch);
      })
      .catch((err) => {
        console.log(err.message);
        Swal.fire({
          position: "top-end",
          icon: "error",
          title: "Already Downloaded",
          showConfirmButton: false,
          timer: 1500,
          customClass: {
            popup: "small-swal-popup",
          },
        });
      });
  };

  const handleDelete = () => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://3d-models-server-theta.vercel.app/models/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            console.log("after delete data", data);
            navigate("/all-models");
            Swal.fire({
              title: "Deleted!",
              text: "Deleted Successfully.",
              icon: "success",
            });
          })
          .catch((err) => console.log(err));
      }
    });
  };

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-6 lg:p-8">
      <div className="card bg-base-100 shadow-xl border border-gray-200 rounded-2xl overflow-hidden">
        <div className="flex flex-col md:flex-row gap-8 p-6 md:p-8">
          <div className="shrink-0 w-full md:w-1/2">
            <img
              src={thumbnailUrl}
              alt=""
              className="w-full object-cover rounded-xl shadow-md"
            />
          </div>

          <div className="flex flex-col justify-center space-y-4 w-full md:w-1/2">
            {/* Title */}
            <h1 className="text-3xl md:text-4xl font-bold text-gray-800">
              {name}
            </h1>

            {/* Category Badge */}
            <div className="badge badge-lg badge-outline text-pink-600 border-pink-600 font-medium">
              {category}
            </div>

            {/* Created By */}
            <p className="badge badge-lg badge-outline text-pink-600 border-pink-600 font-medium">
              Downloads: {downloads}
            </p>

            {/* Created By */}
            <p className="text-secondary leading-relaxed text-base md:text-lg">
              {created_by}
            </p>

            {/* Description */}
            <p className="text-gray-600 leading-relaxed text-base md:text-lg">
              {description}
            </p>

            {/* Optional: Action Buttons */}
            <div className="flex gap-3 mt-6">
              <Link
                to={`/update-model/${_id}`}
                className="btn btn-primary rounded-full bg-linear-to-r from-pink-500 to-red-600 text-white border-0 hover:from-pink-600 hover:to-red-700"
              >
                Update Model
              </Link>
              <button
                onClick={handleDownload}
                className="btn btn-secondary rounded-3xl"
              >
                Download
              </button>
              <button
                onClick={handleDelete}
                className="btn btn-outline rounded-full border-gray-300 hover:border-pink-500 hover:text-pink-600"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ModelDetails;
