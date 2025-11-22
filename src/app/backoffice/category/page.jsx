"use client";

import BaseTable from "@/components/_shared/BaseTable";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, Funnel, Pencil, Plus, Power, Search, Trash2 } from "lucide-react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import CategoryDeleteDialog from "@/components/core/backoffice/category/CategoryDeleteDialog";
import CategoryEditDialog from "@/components/core/backoffice/category/CategoryEditDialog";
import CategoryAddDialog from "@/components/core/backoffice/category/CategoryAddDialog";
import { useGetAllCategory } from "@/hooks/category.hook";
import { useBackofficeBreadcrumb } from "@/contexts/backoffice-breadcrumb.context";
import { useDebounce } from "@/hooks/use-debounce.hook";

export default function DashboardCategoryPage() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const initialSearchTerm = searchParams.get("search") || "";
  const [searchTerm, setSearchTerm] = useState(initialSearchTerm);
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const initialSortKey = searchParams.get("sortKey") || null;
  const initialSortDirection = searchParams.get("sortDir") || "none";
  const [sortConfig, setSortConfig] = useState({
    key: initialSortKey,
    direction: initialSortDirection,
  });
  const { setBreadcrumb } = useBackofficeBreadcrumb();

  useEffect(() => {
    setBreadcrumb([
      { label: "Dashboard", href: "/backoffice/overview" },
      { label: "Course", href: "/backoffice/course" },
      { label: "Category", href: "/backoffice/category" },
    ]);
  }, [setBreadcrumb]);

  const { categories, isLoading, isPending, refetch } = useGetAllCategory({
    params: {
      ...(debouncedSearchTerm
        ? {
            search: debouncedSearchTerm,
          }
        : {}),
      ...(sortConfig.direction !== "none" && sortConfig.key
        ? {
            order_by: [
              {
                field: sortConfig.key,
                direction: sortConfig.direction,
              },
            ],
          }
        : {}),
    },
  });

  const buildQueryString = useCallback((search, sortKey, sortDir) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (sortKey && sortDir !== "none") {
      params.set("sortKey", sortKey);
      params.set("sortDir", sortDir);
    }
    return params.toString();
  }, []);

  useEffect(() => {
    const nextQuery = buildQueryString(
      debouncedSearchTerm,
      sortConfig.key,
      sortConfig.direction
    );
    const currentQuery = searchParams.toString();
    if (nextQuery === currentQuery) return;

    const nextUrl = nextQuery ? `${pathname}?${nextQuery}` : pathname;
    router.replace(nextUrl, { scroll: false });
  }, [
    pathname,
    buildQueryString,
    router,
    searchParams,
    debouncedSearchTerm,
    sortConfig.key,
    sortConfig.direction,
  ]);

  const [showEditModal, setShowEditModal] = useState({
    data: null,
    status: false,
  });
  const [showDeleteModal, setShowDeleteModal] = useState({
    data: null,
    status: false,
  });
  const [showAddModal, setShowAddModal] = useState({
    data: null,
    status: false,
  });

  const columns = useMemo(
    () => [
      { key: "name", header: "Name", sortable: true },
      {
        key: "actions",
        header: "",
        sortable: false,
        actions: [
          {
            label: "Edit",
            action: "edit",
            icon: Pencil,
          },
          { label: "Delete", action: "delete", icon: Trash2 },
        ],
      },
    ],
    []
  );

  const searchFields = useMemo(() => ["title", "is_active"], []);

  const handleRowAction = (action, row) => {
    switch (action) {
      case "detail":
        // TODO: handle detail action
        break;
      case "edit":
        handleShowEditModal(row);
        break;
      case "delete":
        handleShowDeleteModal(row);
        break;
      case "changeStatus":
        // TODO: handle change status action
        break;
      default:
        break;
    }
  };

  const handleShowEditModal = (data) => {
    setShowEditModal({
      data: !showEditModal.status && data ? data : null,
      status: !showEditModal.status,
    });
  };

  const handleShowDeleteModal = (data) => {
    setShowDeleteModal({
      data: !showDeleteModal.status && data ? data : null,
      status: !showDeleteModal.status,
    });
  };

  const handleShowAddModal = () => {
    setShowAddModal({ status: !showAddModal.status });
  };

  return (
    <>
      <div className="flex flex-col gap-4 md:gap-6">
        <h1 className="text-2xl font-bold">Category</h1>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex gap-4">
            <div className="relative w-full max-w-sm">
              <Label htmlFor="search" className="sr-only">
                Search
              </Label>
              <Input
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search category..."
                className="pl-10"
              />
              <Search className="pointer-events-none absolute top-1/2 left-2 size-4 -translate-y-1/2 opacity-50 select-none" />
            </div>
          </div>
          <div className="flex gap-4">
            <Button variant="default" onClick={() => handleShowAddModal()}>
              <Plus className="size-4" /> Add
            </Button>
          </div>
        </div>

        <BaseTable
          data={categories}
          searchFields={searchFields}
          searchTerm={searchTerm}
          onRowAction={handleRowAction}
          columns={columns}
          isLoading={isLoading || isPending}
          serverSide={true}
          sortConfig={sortConfig}
          onSortChange={setSortConfig}
        />
        {/* Modals */}
        <CategoryAddDialog
          data={showAddModal}
          onOpenChange={handleShowAddModal}
          onSuccess={() => refetch()}
        />

        <CategoryEditDialog
          data={showEditModal}
          onOpenChange={handleShowEditModal}
          onSuccess={() => refetch()}
        />

        <CategoryDeleteDialog
          data={showDeleteModal}
          onOpenChange={handleShowDeleteModal}
          onSuccess={() => refetch()}
        />
      </div>
    </>
  );
}
