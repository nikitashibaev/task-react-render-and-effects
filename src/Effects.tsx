import { useEffect, useRef, useState } from 'react';
import { subscribe, unsubscribe } from './resources/API';

export function Effects(props: { sourceId: string }) {
    const { sourceId } = props;
    const [lastMessage, setLastMessage] = useState<number>(-1);
    const callbackRef = useRef<((message: number) => void) | null>(null);

    useEffect(() => {
        const handleMessage = (message: number) => {
            setLastMessage(message);
        };
        callbackRef.current = handleMessage;
        subscribe(sourceId, handleMessage);
        return () => {
            if (callbackRef.current) {
                unsubscribe(sourceId, callbackRef.current);
                callbackRef.current = null;
            }
        };
    }, [sourceId]);

    useEffect(() => {
        setLastMessage(-1);
    }, [sourceId]);

    return (
        <div>
            {sourceId}: {lastMessage}
        </div>
    );
}
