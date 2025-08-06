import React from "react";
import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { BreadcrumbWithCustomSeparator } from "./Breadcrumb";

interface HeadType {
  title: string;
  btn: boolean;
  discription?: string;
}

function Head({ title, btn, discription }: HeadType) {
  return (
    <div className="w-full flex items-center justify-between flex-wrap gap-2 py-2 md:py-3 xl:py-4">
      <div className="flex flex-col gap-2">
        <h1 className="text-xl md:text-2xl xl:text-4xl">{title}</h1>
        {discription ? (
          <p className="opacity-60 text-sm">{discription}</p>
        ) : 
        <BreadcrumbWithCustomSeparator/>
        }
      </div>
      {btn && (
        <div className="flex items-center">
          <Button variant="dashboard">
            <Plus />
            Add product
          </Button>
        </div>
      )}
    </div>
  );
}

export default Head;
