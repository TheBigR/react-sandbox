import { useCallback, useState } from "react";


interface Params {
    itemHeight: number;
    containerHeight: number;
    itemCount: number;
}

export const useVirtualList = ({ itemHeight, containerHeight, itemCount }: Params) => {
    const [scrollTop, setScrollTop] = useState(0);

    const onScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
        setScrollTop(e.currentTarget.scrollTop);
    }, []);

    const startIndex = Math.floor(scrollTop / itemHeight);
    const visibleCount = Math.ceil(containerHeight / itemHeight) + 5;
    const endIndex = Math.min(itemCount - 1, startIndex + visibleCount);
    const offsetY = startIndex * itemHeight;
    const totalHeight = itemCount * itemHeight;

    return {
        onScroll,
        startIndex,
        endIndex,
        offsetY,
        totalHeight,
    };

}