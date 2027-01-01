import { t } from "@lingui/core/macro";
import { ActionIcon, Tooltip } from "@mantine/core";
import { IconFileDownload } from "@tabler/icons-react";
import { useServerInstanceContext } from "../../core/context/ServerInstanceContext";
import useApiRequest from "../../core/hooks/useApiRequest";

type Props = {
  objId: string;
  name: string;
};

export default function DownloadObjectButton({ objId, name }: Props) {
  const { kopiaService, currentServer } = useServerInstanceContext();

  const unMountAction = useApiRequest({
    showErrorAsNotification: true,
    action: () => kopiaService.clientGetFile(objId, name),
    onReturn(data) {
      const fileData = new Blob([data.content], { type: data.contentType });
      const fileUrl = window.URL.createObjectURL(fileData);
      const tempBrowserLink = document.createElement("a");
      tempBrowserLink.href = fileUrl;
      tempBrowserLink.setAttribute("download", name);
      tempBrowserLink.click();
      tempBrowserLink.remove();
    }
  });
  return (
    <Tooltip label={t`Download`}>
      <ActionIcon
        variant="subtle"
        color="blue.5"
        component="a"
        disabled={currentServer?.id === undefined}
        onClick={() => unMountAction.execute()}
      >
        <IconFileDownload size={18} />
      </ActionIcon>
    </Tooltip>
  );
}
