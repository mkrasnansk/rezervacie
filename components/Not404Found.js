"use client";
import { useI18n } from "@/locales/client";
import { Cog6ToothIcon } from "@heroicons/react/24/outline";
import React from "react";

export const Not404Found = () => {
	const t = useI18n();
	return (
		<div className="grid h-screen min-h-full px-6 py-24 bg-white dark:bg-black/75 place-items-center sm:py-32 lg:px-8">
			<div className="text-center">
				<p className="text-base font-semibold text-basic-base dark:text-secondary-300 ">{t("notFound.title")}</p>
				<h1 className="mt-4 text-3xl font-bold tracking-tight text-secondary-900 dark:text-secondary-400 sm:text-5xl/tight xl:max-w-[1000px] text-balance">
					{t("notFound.text")}
				</h1>
				<div className="flex gap-4 items-center justify-center w-full">
					<p className="text-center text-secondary-500 dark:text-secondary-400 my-4 animate-pulse">{t("notFound.redirectingHome")}</p>
					<Cog6ToothIcon className="w-5 h-5 text-secondary-500 animate-spin duration-2000  " />
				</div>
			</div>
		</div>
	);
};
