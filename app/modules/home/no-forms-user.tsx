import { ClipboardIcon } from '~/ui/icons';

export function NoFormsUser() {
  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-100">
        <ClipboardIcon className="h-7 w-7 text-brand-400" strokeWidth={1.5} />
      </div>
      <p className="text-base font-medium text-gray-600">No forms available yet</p>
      <p className="mt-1 text-sm text-gray-400">Check back soon or sign in as admin to create forms</p>
    </div>
  );
}
