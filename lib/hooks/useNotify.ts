import {notification} from 'antd';
import {ArgsProps} from 'antd/lib/notification';
import {useCallback} from 'react';

type NotificationType = 'success' | 'info' | 'warning' | 'error';

const useNotify = () => {
	const notify = useCallback(
		(
			type: NotificationType,
			message: string,
			description?: string,
			config?: Partial<ArgsProps>,
		) => {
			notification[type]({
				message,
				description,
				...config,
			});
		},
		[],
	);

	return {notify};
};

export default useNotify;
