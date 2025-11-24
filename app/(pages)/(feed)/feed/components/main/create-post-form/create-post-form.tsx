"use client";

import React, { useEffect, useState, useTransition } from "react";
import { PostFormActions } from "./post-form-actions";
import { useForm } from "react-hook-form";
import { Form, FormControl, FormField, FormItem } from "@/components/ui/form";
import { CreatePostFormContext } from "./create-post-form-context";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  CreatePostValidator,
  TCreatePostValidator,
} from "@/app/(server)/lib/dtos/post.dto";
import Image from "next/image";
import { TrashIcon } from "lucide-react";
import { usePostMutation } from "./hooks/use-post-mutation";
import { toast } from "sonner";
import { toBase64 } from "@/lib/utils";

export default function CreatePostForm() {
  const [submitting, startSubmit] = useTransition();
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const form = useForm({
    defaultValues: {
      content: "",
      image: undefined,
      privacy: "PUBLIC",
    },
    resolver: zodResolver(CreatePostValidator),
    disabled: submitting,
  });

  const postContent = form.watch("content");
  const selectedImage = form.watch("image");

  // When image changes, update preview
  useEffect(() => {
    if (!selectedImage) {
      setImagePreview(null);
      return;
    }

    // alert("Image selected");
    const url = URL.createObjectURL(selectedImage);
    setImagePreview(url);

    return () => URL.revokeObjectURL(url);
  }, [selectedImage]);

  const { mutate, isPending, isSuccess } = usePostMutation();

  useEffect(() => {
    if (isPending) {
      toast.info("Your post is being published...");
    }
    if (isSuccess) {
      toast.success("Post created successfully!");
    }
  }, [isSuccess, isPending]);

  const onPostSubmit = async (data: TCreatePostValidator) => {
    toast.info("Preparing your post...");
    mutate({
      data,
    });
    form.reset();
    setImagePreview(null);
  };

  const removeImage = () => {
    form.setValue("image", undefined);
    setImagePreview(null);
  };

  return (
    <CreatePostFormContext.Provider
      value={{
        setImage: (file: File | undefined) => form.setValue("image", file),
      }}
    >
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onPostSubmit)}
          className="_feed_inner_text_area _b_radious6 _padd_b24 _padd_t24 _padd_r24 _padd_l24 _mar_b16"
        >
          {/* TEXT AREA */}
          <div className="_feed_inner_text_area_box">
            <div className="_feed_inner_text_area_box_image">
              <img
                src="/assets/images/txt_img.png"
                alt="Image"
                className="_txt_img"
              />
            </div>

            <FormField
              name="content"
              control={form.control}
              render={({ field }) => (
                <FormItem className="w-full">
                  <FormControl>
                    <div className="form-floating _feed_inner_text_area_box_form">
                      <textarea
                        className="form-control _textarea peer"
                        placeholder="Leave a comment here"
                        id="floatingTextarea"
                        {...field}
                      />
                      {postContent.length < 1 && (
                        <label
                          className="_feed_textarea_label"
                          htmlFor="floatingTextarea"
                        >
                          <span className="flex gap-1 pb-2">
                            Write something ...
                          </span>
                        </label>
                      )}
                    </div>
                  </FormControl>
                </FormItem>
              )}
            />
          </div>

          {/* IMAGE PREVIEW WITH REMOVE BUTTON */}
          {imagePreview && (
            <div className="relative mt-3 inline-block">
              <Image
                src={imagePreview}
                height={128}
                width={128}
                alt="preview"
                className="max-w-32 object-cover rounded-md border"
              />

              <div className="_rounded-md overflow-clip size-6">
                <button
                  type="button"
                  onClick={removeImage}
                  className="absolute overflow-clip -top-2 -right-2 bg-black/70 text-white _rounded-md w-6 h-6 flex items-center justify-center text-xs hover:bg-black/90"
                >
                  <TrashIcon className="size-4" />
                </button>
              </div>
            </div>
          )}

          {/* PRIVACY RADIO BUTTONS */}
          <FormField
            name="privacy"
            control={form.control}
            render={({ field }) => (
              <FormItem className="mt-4">
                <FormControl>
                  <div className="flex gap-4 items-center">
                    {/* PUBLIC */}
                    <label
                      className={`flex items-center gap-2 cursor-pointer px-3 py-1 rounded-full border ${
                        field.value === "PUBLIC"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        value="PUBLIC"
                        checked={field.value === "PUBLIC"}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      <span className="text-sm">Public</span>
                    </label>

                    {/* PRIVATE */}
                    <label
                      className={`flex items-center gap-2 cursor-pointer px-3 py-1 rounded-full border ${
                        field.value === "PRIVATE"
                          ? "border-blue-500 bg-blue-50"
                          : "border-gray-300"
                      }`}
                    >
                      <input
                        type="radio"
                        value="PRIVATE"
                        checked={field.value === "PRIVATE"}
                        onChange={(e) => field.onChange(e.target.value)}
                      />
                      <span className="text-sm">Private</span>
                    </label>
                  </div>
                </FormControl>
              </FormItem>
            )}
          />

          {/* ACTIONS */}
          <PostFormActions />
        </form>
      </Form>
    </CreatePostFormContext.Provider>
  );
}
