import { Button, Input, Select, RTE } from "../index";

import React,{useCallback} from "react";
import { useNavigate,Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useSelector } from "react-redux";
import { service as appwriteService } from "../../appwrite/config";

export default function PostForm({ post }) {
    const { register, handleSubmit, watch, setValue, control, getValues } = useForm({
        defaultValues: {
            title: post?.title || "",
            slug: post?.$id || "",
            content: post?.content || "",
            status: post?.status || "active",
        },
    });

    const navigate = useNavigate();
    const userData = useSelector((state) => state.auth.userData);
    const [error, setError] = React.useState("");
    const [loading, setLoading] = React.useState(false);

    // Set form values when post changes (for edit mode)
    React.useEffect(() => {
        if (post) {
            setValue("title", post.title || "");
            setValue("slug", post.$id || "");
            setValue("content", post.content || "");
            setValue("status", post.status || "active");
        }
    }, [post, setValue]);

    const submit = async (data) => {
        setError("");
        setLoading(true);

        try {
            if (post) {
                // Update existing post
                let file = null;

                if (data.image && data.image[0]) {
                    file = await appwriteService.uploadFile(data.image[0]);

                    // Delete old image if it exists
                    if (post.featuredimage) {
                        await appwriteService.deleteFile(post.featuredimage);
                    }
                }

                const dbPost = await appwriteService.updatePost(post.$id, {
                    ...data,
                    featuredimage: file ? file.$id : post.featuredimage,
                });

                if (dbPost) {
                    navigate(`/post/${dbPost.$id}`);
                }
            } else {
                // Create new post
                if (!data.image || !data.image[0]) {
                    setError("Please select an image for the post");
                    setLoading(false);
                    return;
                }

                const file = await appwriteService.uploadFile(data.image[0]);

                if (file) {
                    const dbPost = await appwriteService.createPost(
                        data.title,
                        data.slug,
                        data.content,
                        file.$id,
                        data.status,
                        userData.$id
                    );

                    if (dbPost) {
                        navigate(`/post/${dbPost.$id}`);
                    }
                }
            }
        } catch (error) {
            console.error("Post submission error:", error);
            setError(error.message || "Failed to submit post. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const slugTransform = useCallback((value) => {
        if (value && typeof value === "string")
            return value
                .trim()
                .toLowerCase()
                .replace(/[^a-zA-Z\d\s]+/g, "-")
                .replace(/\s/g, "-");

        return "";
    }, []);

    React.useEffect(() => {
        const subscription = watch((value, { name }) => {
            if (name === "title") {
                setValue("slug", slugTransform(value.title), { shouldValidate: true });
            }
        });

        return () => subscription.unsubscribe();
    }, [watch, slugTransform, setValue]);

    return (
        <form onSubmit={handleSubmit(submit)} className="flex flex-wrap">
            {error && (
                <div className="w-full px-2 mb-4">
                    <p className="text-red-500 text-center bg-red-100 dark:bg-red-900/20 p-3 rounded-lg">{error}</p>
                </div>
            )}
            <div className="w-2/3 px-2">
                <Input
                    label="Title :"
                    placeholder="Title"
                    className="mb-4"
                    {...register("title", { required: true })}
                />
                <Input
                    label="Slug :"
                    placeholder="Slug"
                    className="mb-4"
                    {...register("slug", { required: true })}
                    onInput={(e) => {
                        setValue("slug", slugTransform(e.currentTarget.value), { shouldValidate: true });
                    }}
                    disabled={!!post}
                />
                <RTE label="Content :" name="content" control={control} defaultValue={post?.content || ""} />
            </div>
            <div className="w-1/3 px-2">
                <Input
                    label="Featured Image :"
                    type="file"
                    className="mb-4"
                    accept="image/png, image/jpg, image/jpeg, image/gif"
                    {...register("image", { required: !post })}
                />
                {post && (
                    <div className="w-full mb-4">
                        <label className="block mb-1 font-medium text-gray-300">Current Image:</label>
                        {post.featuredimage ? (
                            <img
                                src={appwriteService.getFilePreview(post.featuredimage)}
                                alt={post.title}
                                className="w-full h-32 object-cover rounded-lg"
                                onError={(e) => {
                                    e.target.style.display = 'none';
                                }}
                                onLoad={() => {
                                    console.log("PostForm preview image loaded:", post.featuredimage);
                                }}
                                crossOrigin="anonymous"
                            />
                        ) : (
                            <div className="w-full h-32 flex items-center justify-center bg-gray-600 rounded-lg">
                                <span className="text-gray-400 text-sm">No Image</span>
                            </div>
                        )}
                    </div>
                )}
                <Select
                    options={["active", "inactive"]}
                    label="Status"
                    className="mb-4"
                    {...register("status", { required: true })}
                />
                <Button type="submit" bgColor={post ? "bg-green-500" : undefined} className="w-full" disabled={loading}>
                    {loading ? (post ? "Updating..." : "Submitting...") : (post ? "Update" : "Submit")}
                </Button>
            </div>
        </form>
    );
}